function NotFound(props){
    return(
    <div className={`${props.theme} bg-slate-50 text-slate-900 dark:bg-slate-800 dark:text-white w-full h-screen flex justify-center`}>
        <div className="flex flex-col items-center max-w-3xl gap-5">
            <h1 className="text-6xl font-bold text-black dark:text-white text-center">404 Page Not Found!</h1>
            <p>We're sorry! We can't find the page you're looking for.</p>
        </div>
    </div>

    )
}

export default NotFound;