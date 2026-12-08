function loanEligible(customerName: string, creditScore: number, income: number, isEmployed: boolean, debtToIncomeRatio: number): void {
    if (creditScore > 750) {
        console.log("the loan is automatically approved.");
    }
    else if (creditScore >= 650 && creditScore <= 750) {
        if (income >= 50000) {
            if (isEmployed) {
                if (debtToIncomeRatio < 40) {
                    console.log("the loan is approved.");
                } else {
                    console.log("the loan is denied.");
                }
            } else {
                console.log("the loan is denied.");
            }
        } else {
            console.log("the loan is denied.");
        }
    }
    else {
        console.log("the loan is denied.");
    }
}

loanEligible("John Doe", 720, 55000.0, true, 35.0);