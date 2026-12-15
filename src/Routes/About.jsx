function About(props){
    return(
    <div className={`${props.theme} bg-slate-50 text-slate-900 dark:bg-slate-800 dark:text-white w-full h-screen flex justify-center pt-12`}>
        <div className="flex flex-col items-center max-w-3xl gap-5">
            <h1 className="text-6xl font-bold text-black dark:text-white text-center">About Page</h1>
            <p className="font-bold text-2xl">This website was made with two main javascript frameworks, React, and Tailwind. 
                The Pokemon and Abilities Tab are both coded by Connor to use the PokeApi to find 
                information about any needed pokemon/ability</p>
        </div>
    </div>

    )
}

export default About;