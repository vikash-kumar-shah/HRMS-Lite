from fastapi import FastAPI, HTTPException, Body, status
from datetime import datetime
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from database import employee_collection, attendance_collection
from models import EmployeeModel, AttendanceModel, CreateEmployeeSchema, CreateAttendanceSchema

app = FastAPI(title="HRMS Lite API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Employee Endpoints ---

@app.post("/employees/", response_description="Add new employee", response_model=EmployeeModel, status_code=status.HTTP_201_CREATED)
async def create_employee(employee: CreateEmployeeSchema = Body(...)):
    employee_dict = employee.dict()
    
    # Check for duplicates
    if await employee_collection.find_one({"email": employee.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    if await employee_collection.find_one({"employee_id": employee.employee_id}):
        raise HTTPException(status_code=400, detail="Employee ID already exists")

    new_employee = await employee_collection.insert_one(employee_dict)
    created_employee = await employee_collection.find_one({"_id": new_employee.inserted_id})
    return created_employee

@app.get("/employees/", response_description="List all employees", response_model=List[EmployeeModel])
async def list_employees():
    employees = await employee_collection.find().to_list(1000)
    return employees

@app.delete("/employees/{employee_id}", response_description="Delete an employee")
async def delete_employee(employee_id: str):
    delete_result = await employee_collection.delete_one({"employee_id": employee_id})
    
    if delete_result.deleted_count == 1:
        await attendance_collection.delete_many({"employee_id": employee_id})
        return {"message": f"Employee {employee_id} deleted successfully"}
    
    raise HTTPException(status_code=404, detail=f"Employee {employee_id} not found")

# --- Attendance Endpoints ---

@app.post("/attendance/", response_description="Mark attendance", response_model=AttendanceModel, status_code=status.HTTP_201_CREATED)
async def mark_attendance(attendance: CreateAttendanceSchema = Body(...)):
    attendance_dict = attendance.dict()

    if not await employee_collection.find_one({"employee_id": attendance.employee_id}):
        raise HTTPException(status_code=404, detail="Employee not found")

    
    attendance_dict["date"] = attendance.date.isoformat() 

    existing = await attendance_collection.find_one({
        "employee_id": attendance.employee_id, 
        "date": attendance_dict["date"]
    })
    
    if existing:
        raise HTTPException(status_code=400, detail="Attendance already marked for this date")

    new_attendance = await attendance_collection.insert_one(attendance_dict)
    created_attendance = await attendance_collection.find_one({"_id": new_attendance.inserted_id})
    return created_attendance

@app.get("/attendance/", response_description="List attendance records", response_model=List[AttendanceModel])
async def list_attendance(employee_id: str = None, date: str = None):
    query = {}
    if employee_id:
        query["employee_id"] = employee_id
    if date:
        query["date"] = date
        
    records = await attendance_collection.find(query).to_list(1000)
    return records

@app.get("/dashboard-stats")
async def get_dashboard_stats():
    total_employees = await employee_collection.count_documents({})
    
    today = datetime.now().date().isoformat()
    present_today = await attendance_collection.count_documents({"date": today, "status": "Present"})
    
    return {
        "total_employees": total_employees,
        "present_today": present_today
    }

@app.get("/stats/employee-presence")
async def get_employee_presence_stats():
    
    pipeline = [
        {"$match": {"status": "Present"}},
        {"$group": {"_id": "$employee_id", "total_present": {"$sum": 1}}}
    ]
    stats_cursor = attendance_collection.aggregate(pipeline)
    stats = await stats_cursor.to_list(length=1000)
    
    stats_map = {item["_id"]: item["total_present"] for item in stats}
    employees = await employee_collection.find().to_list(1000)
    
    result = []
    for emp in employees:
        result.append({
            "employee_id": emp["employee_id"],
            "full_name": emp["full_name"],
            "total_present": stats_map.get(emp["employee_id"], 0)
        })
        
    return result
