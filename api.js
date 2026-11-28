
const API_BASE_URL =
    "https://databasesample.com/mock/university-sample-database";

// Get Students
async function getStudents() {
    try {
        const response = await fetch(
            `${API_BASE_URL}/students?_expand=person,program`
        );

        if (!response.ok) {
            throw new Error("Student API failed");
        }

        const students = await response.json();
        console.log("Students:", students);

        return students;

    } catch (error) {
        console.error("Student Error:", error);
        return [];
    }
}

// Get Invoices
async function getInvoices() {
    try {
        const response = await fetch(`${API_BASE_URL}/invoices`);

        if (!response.ok) {
            throw new Error("Invoice API failed");
        }

        const invoices = await response.json();
        console.log("Invoices:", invoices);

        return invoices;

    } catch (error) {
        console.error("Invoice Error:", error);
        return [];
    }
}

// Get Payments
async function getPayments() {
    try {
        const response = await fetch(`${API_BASE_URL}/payments`);

        if (!response.ok) {
            throw new Error("Payment API failed");
        }

        const payments = await response.json();
        console.log("Payments:", payments);

        return payments;

    } catch (error) {
        console.error("Payment Error:", error);
        return [];
    }
}
