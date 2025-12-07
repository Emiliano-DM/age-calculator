export function createAgeCalculator() {
    return (birthDate:Date, targetDate:Date)=>{
        if (birthDate > targetDate) throw RangeError('Target date cannot be before birth date')
        let yearDifference = targetDate.getFullYear() - birthDate.getFullYear()
        if (hasHadBirthday(birthDate, targetDate)) return yearDifference 
        return yearDifference - 1
    }
}

function hasNotHadBirthday(birthDate: Date, targetDate: Date) {
    return birthDate.getMonth() > targetDate.getMonth() ||
        birthDate.getMonth() === targetDate.getMonth() && birthDate.getDate() >= targetDate.getDate()
}

function hasHadBirthday(birthDate: Date, targetDate: Date){
    return !hasNotHadBirthday(birthDate,targetDate)
}
