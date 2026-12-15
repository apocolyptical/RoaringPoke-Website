function Home(props){
    return(
    <div className={`${props.theme} bg-slate-50 text-slate-900 dark:bg-slate-800 dark:text-white w-full h-screen flex justify-center`}>
        <div className="flex flex-col items-center max-w-3xl gap-5">
            <h1 className="text-6xl font-bold text-black dark:text-white text-center pt-12">Home Page</h1>
            <p className="font-bold text-2xl">This is a website made by Connor Stout as a passion project. 
                This has been used as a study tool for him as most all videos are 
                used for studying the comptia A+. Go to the about page to find out how this was created</p>
        </div>
    </div>

    )
}

export default Home;