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
# NPRCET R-2025 NPTEL credit mapping (section 4.8).
# Regular courses may use relative grading.
total = sum(marks)
average = total / len(marks)

if average >= 90:
    grade = "O"
elif average >= 80:
    grade = "A+"
elif average >= 70:
    grade = "A"
elif average >= 60:
    grade = "B+"
elif average >= 50:
    grade = "B"
elif average >= 40:
    grade = "C"
else:
    grade = "U"

# Part 3: result
print("Name:", name)
print(f"Total: {total:.2f} / {len(marks) * 100}")
print(f"Average: {average:.2f}")
print("Grade:", grade)
