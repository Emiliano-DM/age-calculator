import { createAgeCalculator } from "./age-calculator";
describe('age-calculator', ()=>{
    describe('already had birthday this year', ()=>{
        describe('it is your birthday', ()=>{
        test.each([
            {birthDate: "1979/02/15", targetDate: "2000/02/15", expected: 21},
            {birthDate: "1950/01/31", targetDate: "2001/01/31", expected: 51},
            {birthDate: "2015/03/10", targetDate: "2022/03/10", expected: 7},
        ])(' birthdate:$birthDate, targetdate:$targetDate, expected:$expected', ({birthDate, targetDate, expected})=>{
            //Arrange
            const sut = createAgeCalculator();
            //Act
            const actual = sut(new Date(birthDate), new Date(targetDate))
            //Assert
            expect(actual).toBe(expected)
        })
        })
        test.each([
            {birthDate: "1979/02/15", targetDate: "2000/03/21", expected: 21},
            {birthDate: "1950/01/31", targetDate: "2001/03/21", expected: 51},
            {birthDate: "2015/03/10", targetDate: "2022/03/21", expected: 7},
        ])(' birthdate:$birthDate, targetdate:$targetDate, expected:$expected', ({birthDate, targetDate, expected})=>{
            //Arrange
            const sut = createAgeCalculator();
            //Act
            const actual = sut(new Date(birthDate), new Date(targetDate))
            //Assert
            expect(actual).toBe(expected)
        })
    })

    describe('have still not had birthday this year', ()=>{
        describe('birthdate in a later month', ()=>{
            test.each([
                {birthDate: "1979/02/15", targetDate: "2000/01/21", expected: 20},
                {birthDate: "2015/04/30", targetDate: "2022/03/21", expected: 6},
                {birthDate: "1980/10/30", targetDate: "1999/01/21", expected: 18},
            ])(' birthdate:$birthDate, targetdate:$targetDate, expected:$expected', ({birthDate, targetDate, expected})=>{
                //Arrange
                const sut = createAgeCalculator();
                //Act
                const actual = sut(new Date(birthDate), new Date(targetDate))
                //Assert
                expect(actual).toBe(expected)
            })
        })
        
        describe('birthday in same month but later day', ()=>{
            test.each([
                {birthDate: "1950/01/31", targetDate: "2001/01/21", expected: 50},
                {birthDate: "1980/10/30", targetDate: "1999/10/21", expected: 18},
                {birthDate: "2000/02/29", targetDate: "2010/02/21", expected: 9},
            ])(' birthdate:$birthDate, targetdate:$targetDate, expected:$expected', ({birthDate, targetDate, expected})=>{
                //Arrange
                const sut = createAgeCalculator();
                //Act
                const actual = sut(new Date(birthDate), new Date(targetDate))
                //Assert
                expect(actual).toBe(expected)
            })
        })

    })

    describe('target date is previous to  birthday', ()=>{
        test.each([
            {birthDate: "1979/02/15", targetDate: "1950/01/21", expected: RangeError},
            {birthDate: "1950/02/31", targetDate: "1950/01/21", expected: RangeError('Target date cannot be before birth date')},
            {birthDate: "2015/03/30", targetDate: "2015/03/21", expected: RangeError('Target date cannot be before birth date')},
        ])(' birthdate:$birthDate, targetdate:$targetDate, expected:$expected', ({birthDate, targetDate, expected})=>{
            //Arrange
            const sut = createAgeCalculator();
            //Act
            const actual = () => sut(new Date(birthDate), new Date(targetDate))
            //Assert
            expect(actual).toThrow(expected)
        })
    })

})

