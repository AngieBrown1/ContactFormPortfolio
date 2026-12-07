export function validateForm(data){
    console.log("Validating...");
    console.log(data);

    //Store error messages in an array
    const errors = [];

    //Validate method (HTML or Text)
    const validMethods = ['HTML', 'text'];
    if (data.mailList === 'on'){
    if(!validMethods.includes(data.method)) {
        errors.push('Format must be HTML or Text.')
    }
}
    //validate how met
    const validMet = ['work', 'event', 'friends'];
    if(!validMet.includes(data.met)) {
        errors.push('How we met must be work, event, or friends');
    }


    //validate first name
    if ((data.fname || '').trim() === '') {
        errors.push("First name is required.")
    }

    //validate last name
    if ((data.lname || '').trim() === '') {
        errors.push("Last name is required.")
    }

    //return result
    console.log(errors);
    return {
        isValid: errors.length === 0,
        errors
    }
    };