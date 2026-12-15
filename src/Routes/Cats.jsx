import { useEffect } from "react";

function Cats(props){

    const URL = `https://api.thecatapi.com/v1/images/search?api_key=`;
    const API_KEY = 'live_QVP4kzKmshrOFHcjikkkN46GFAAdQepNtVdEVdPxpp1sMXloCtADSoyVKAiQaTMA';

    async function fetchCat() {

        const data = await fetch(`${URL}${API_KEY}`)
        if(data.ok){
            data.json().then(json => {
                console.log(json)

                document.getElementById("image").src = json[0].url
            })

        } else{
            console.log("Hellow")
        }
    }

    return(
    <div className={`${props.theme} bg-slate-50 text-slate-900 dark:bg-slate-800 dark:text-white w-screen min-h-screen flex justify-center overflow-hidden`}>
        <div className="flex flex-col items-center max-w-3xl gap-5">
            <h1 className="text-6xl font-bold text-black dark:text-white text-center pt-12">Kitty Page</h1>
            <p className="font-bold text-2xl">Want Kitty?</p>
            <button className="border-4 border-Duskball-Bottom bg-Duskball-Circle hover:bg-Duskball-Darker-Circle hover:cursor-pointer p-2 rounded-2xl" onClick={fetchCat}>Click For Kitty</button>
            <img id = "image" src={null}/>
        </div>
    </div>

    )
}

export default Cats;