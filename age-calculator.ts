export function createAgeCalculator() {
    return {
        calculateAge: (birthDate:Date, targetDate:Date)=>{
        if (birthDate > targetDate) throw RangeError('Target date cannot be before birth date')
        let yearDifference = targetDate.getFullYear() - birthDate.getFullYear()
        if (hasHadBirthday(birthDate, targetDate)) return yearDifference 
        return yearDifference - 1
        },
        calculateBirthdayWeekStart: (birthDate:Date, targetYear:number)=>{
            const birthdayOnTargetYear = new Date (`${targetYear}/${birthDate.getMonth()+1}/${birthDate.getDate()}`)
            const wednesdayIndex = 3
            if (birthdayOnTargetYear.getDay()> wednesdayIndex){
                birthdayOnTargetYear.setDate(birthdayOnTargetYear.getDate() - birthdayOnTargetYear.getDay())
            } else{
                const preaviousDays = 6;
                birthdayOnTargetYear.setDate(birthdayOnTargetYear.getDate() - preaviousDays)
            }
            return `${birthdayOnTargetYear.getFullYear()}/${(birthdayOnTargetYear.getMonth() +1).toString().padStart(2,'0')}/${(birthdayOnTargetYear.getDate()).toString().padStart(2,'0')}`
        }

    }
}


function hasHadBirthday(birthDate: Date, targetDate: Date){
    return birthDate.getMonth() < targetDate.getMonth() ||
        birthDate.getMonth() === targetDate.getMonth() && birthDate.getDate() <= targetDate.getDate()
}

