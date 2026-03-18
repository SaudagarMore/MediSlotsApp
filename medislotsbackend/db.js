const mysql=require("mysql2");

require("dotenv").config();

const db=mysql.createConnection({
    host:process.env.DB_HOST,
    user:process.env.DB_USER,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
});
db.connect((err)=>{
if(err)
    {
         console.log("Db Connection failed",err);
}
else {
    console.log("Database Connected");
}
});
module.exports=db;


/*
appointments tale
	Field	Type	Null	Key	Default	Extra
	id	int	NO	PRI		auto_increment
	user_id	int	YES	MUL		
	doctor_id	int	YES	MUL		
	appointment_date	date	YES			
	time_slot	varchar(50)	YES			
	payment_id	varchar(100)	YES			
	payment_status	varchar(20)	YES			
	status	varchar(20)	YES		Booked	
	payment_amount	int	YES			

    doctors table
    id	int	NO	PRI		auto_increment
name	varchar(50)	YES			
specilization	varchar(50)	YES			
fees	int	YES			


users table
id	int	NO	PRI		auto_increment
name	varchar(50)	YES			
email	varchar(50)	YES	UNI		
phone	varchar(10)	YES			
password	varchar(50)	YES			
otp	varchar(6)	YES			
is_verified	tinyint(1)	YES		0	
created_date	timestamp	YES		CURRENT_TIMESTAMP	DEFAULT_GENERATED

*/