import { createContext ,useState ,useContext, } from "react";

const ThemeContext=createContext();

export default function ThemeProvider({children}) {
    const [theme,setTheme]=useState("light")
    const [btnname,setbtnname]=useState("Dark_Mode")
    const comboevent=()=>{
      toggleTheme()
      btnnameevent()
    }
    const btnnameevent=()=>{
        setbtnname(a=>(a=="Dark_Mode"?"Light_Mode":"Dark_Mode"))
    }
    const toggleTheme=()=>{
        setTheme(pre=>(pre=="light"?"dark":"light"))
    }
  return (
    <ThemeContext.Provider value={{theme,comboevent,btnname}}>
        {children}
    </ThemeContext.Provider>

  )

}

export const useTheme=()=>useContext(ThemeContext);


