# Part 1: input
def read_mark(subject):
    while True:
        try:
            mark = float(input(f"Marks for subject {subject} (out of 100): "))
            if 0 <= mark <= 100:
                return mark
            print("Enter a mark between 0 and 100.")
        except ValueError:
            print("Enter a valid number.")

name = input("Your name: ").strip()
marks = []
for i in range(1, 6):
    marks.append(read_mark(i))

# Part 2: calculation
# Adjust these example thresholds to match your college's grading rules.
GRADE_O = 90
GRADE_A = 75
GRADE_B = 50
total = sum(marks)
average = total / len(marks)

if average >= GRADE_O:
    grade = "O"
elif average >= GRADE_A:
    grade = "A"
elif average >= GRADE_B:
    grade = "B"
else:
    grade = "Fail"

# Part 3: result
print("Name:", name)
print(f"Total: {total:.2f} / {len(marks) * 100}")
print(f"Average: {average:.2f}")
print("Grade:", grade)
