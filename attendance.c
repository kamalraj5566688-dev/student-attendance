#include <stdio.h>

int main() {
    int total, attended;
    float percentage;

    printf("Enter total number of classes: ");
    scanf("%d", &total);

    printf("Enter number of classes attended: ");
    scanf("%d", &attended);

    if (total <= 0) {
        printf("Invalid total number of classes.\n");
        return 0;
    }

    percentage = (attended * 100.0) / total;

    printf("Attendance Percentage: %.2f%%\n", percentage);

    if (percentage >= 75)
        printf("Status: Eligible for exam ✅\n");
    else
        printf("Status: Not Eligible for exam ❌\n");

    return 0;
}
