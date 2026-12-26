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
