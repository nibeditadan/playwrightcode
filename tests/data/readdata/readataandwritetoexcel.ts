import ExcelJS from 'exceljs';

export async function createExcel(filename: String, maildata: String[]) {
    // 1. Create a new workbook
    const workbook = new ExcelJS.Workbook();

    // 2. Add a worksheet
    const worksheet = workbook.addWorksheet('My Sheet');

    // 3. Define columns
    worksheet.columns = [
        { header: 'SL No', key: 'slno', width: 10 },
        { header: 'Mail Title', key: 'mailtitle', width: 32 }
    ];

    // 4. Add rows
    for (let i: number = 0; i < maildata.length; i++) {
        worksheet.addRow({ slno: i + 1, mailtitle: maildata[i] });
    }
    //worksheet.addRow({ id: 2, name: 'Jane Doe', dob: new Date(1965, 1, 7) });

    // 5. Write to a file
    await workbook.xlsx.writeFile('export.xlsx');
    console.log("File created successfully!");
}


