/* 

1. usestate
2. useEffect
3. Methods - find, filter, map

 */


// HOOKS

export const useDate = () => { 
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec']
    const date = new Date()

    return `${days[date.getDay()]}, ${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()} | ${date.getHours()} : ${date.getMinutes()}`
 }

// COMPONENTS

const Person = ({ name, department, faculty, paid }) => {
    const date = useDate()
    return (
        <div>
            <h1>{name}</h1>
            <p>Department: {department}</p>
            <p>Faculty: {faculty}</p>
            <p>{paid ? "Paid School Fees" : "Haven't paid"}</p>
            <p>Date Paid: {date}</p>
        </div>
    )
}
  

const App = () => {
    return (
        <>
            <Person 
                name="Ogochukwu" 
                department="Computer Science" 
                faculty="Sciences" 
            />
            <Person 
                name="Adaobi" 
                department="Nursing" 
                faculty="Medical Sciences" 
                paid={true}
            />
        </>
    )
}

export default App