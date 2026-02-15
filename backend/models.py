from pydantic import BaseModel, Field, EmailStr, field_validator
from typing import Optional, List
from datetime import date as DateType

class EmployeeModel(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    employee_id: str = Field(..., pattern=r"^\d{5}$")
    full_name: str
    email: EmailStr
    department: str
    joined_date: DateType = Field(default_factory=DateType.today)

    @field_validator('id', mode='before')
    @classmethod
    def validate_id(cls, v):
        if v:
            return str(v)
        return None

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "employee_id": "12345",
                "full_name": "John Doe",
                "email": "john@example.com",
                "department": "IT",
                "joined_date": "2023-01-01"
            }
        }

class AttendanceModel(BaseModel):
    id: Optional[str] = Field(alias="_id", default=None)
    employee_id: str
    date: DateType = Field(default_factory=DateType.today)
    status: str

    @field_validator('id', mode='before')
    @classmethod
    def validate_id(cls, v):
        if v:
            return str(v)
        return None

    class Config:
        populate_by_name = True
        json_schema_extra = {
            "example": {
                "employee_id": "12345",
                "date": "2023-10-25",
                "status": "Present"
            }
        }

class CreateEmployeeSchema(BaseModel):
    employee_id: str = Field(..., pattern=r"^\d{5}$")
    full_name: str
    email: EmailStr
    department: str

class CreateAttendanceSchema(BaseModel):
    employee_id: str
    date: DateType
    status: str
