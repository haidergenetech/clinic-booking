const slots = [
    { id: 1, doctor: "Dr. Sana", day: "Mon", time: "09:00", fee: 1500, booked: false },
    { id: 2, doctor: "Dr. Sana", day: "Mon", time: "09:30", fee: 1500, booked: true },
    { id: 3, doctor: "Dr. Bilal", day: "Mon", time: "10:00", fee: 2000, booked: false },
    { id: 4, doctor: "Dr. Bilal", day: "Tue", time: "11:00", fee: 2000, booked: true },
    { id: 5, doctor: "Dr. Hina", day: "Tue", time: "12:00", fee: 1200, booked: false },
    { id: 6, doctor: "Dr. Hina", day: "Wed", time: "09:00", fee: 1200, booked: true }
];


const abc = "hello from slot"

const sum = (x,y) => {
    return x+y
}

export {sum,abc,slots}