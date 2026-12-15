function Contacts(props){
    return(
    <div className={`${props.theme} bg-slate-50 text-slate-900 dark:bg-slate-800 dark:text-white w-full h-screen flex justify-center`}>
        <div className="flex flex-col items-center max-w-3xl gap-5">
            <h1 className="text-6xl font-bold text-black dark:text-white text-center">Contact Us</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis cupiditate dolor 
                quisquam consequatur voluptas eius laudantium cumque! Fugit dignissimos modi 
                quidem commodi cum officiis? Dolorem eaque omnis mollitia autem ea!</p>
        </div>
    </div>

    )
}

export default Contacts;