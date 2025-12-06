# Kata: Age calculator
Calculate a person's age at a given date, creating a function that takes a person's birth date and a target date and returns their age as an integer

### Test cases
**Revise the cases: think on partitions and boundaries**

Eq. Partitions
- (Birth Year <= Target Year & Birth Month <= Target Month) ||  (Birth Year <= Target Year & Birth Month == Target Month Birth Day <= Target Day)      -> Target year - Birth year 
- Birth Date       > Target Date      | Impossible           
- (Birth Year <= Target Year & Birth Month > Target Month) ||  (Birth Year <= Target Year & Birth Month == Target Month Birth Day > Target Day)     | Target year - Birth year - 1

| Input            |                  | Output |
|------------------|------------------|--------|
| Birth Date       | Target Date      | Age    |
| 1990-03-15       | 2024-12-05       | 34     |
| 1985-07-22       | 2023-08-10       | 38     |
| 2000-01-01       | 2025-01-01       | 25     |
| 1978-11-30       | 2024-11-29       | 45     |
| 1995-06-18       | 2024-06-17       | 28     |
| 2005-09-03       | 2024-12-05       | 19     |
| 1982-04-25       | 2023-04-26       | 41     |

