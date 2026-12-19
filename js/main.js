// Application configuration 

const clinicConfig = {
    Name : "ClininOps",
    location:"Hyderabad",
    currency:"INR",
    version:"1.0.0"
};

// Initial Application data 
const patients =[];

const doctors=[];

const appointments=[];

// Application State 
const applicationState = {
   
    isRunning : true,
    currentPage: "dashboard"
};


// Application Initialization 
function initializeApplication(){
    console.log("================================");
    
    console.log("Initializing ClinicOps...");
    console.log("Clinic:", clinicConfig.Name);
    console.log("Location:", clinicConfig.location);
    console.log("Application version:", clinicConfig.version);

    console.log("Application state:", applicationState);

    console.log("================================");

}

// start Application

initializeApplication();

