from pydantic import BaseModel

class CreditRequest(BaseModel):

    LIMIT_BAL: float

    AGE: int

    PAY_0: int

    BILL_AMT1: float

    PAY_AMT1: float

    SEX: int

    EDUCATION: int

    MARRIAGE: int