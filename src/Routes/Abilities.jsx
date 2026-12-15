import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { Link } from "react-router-dom";

function Abilities(props){
    const params = useParams()

    const URL = `https://pokeapi.co/api/v2/ability/`;
    const basePokemonPageURL = `/pokemon/`;
    const [abilityName, setAbilityName] = useState("");
    const [abilityFound, setAbilityFound] = useState(false);
    const [foundPokemon, setFoundPokemon] = useState([]);

    function handleNameChange(){
        setAbilityName(document.getElementById("abilityNameInput").value);
    }

    async function getPokemonURL(pokemon){
        const newPokemon = pokemon.pokemon.url
        const data = await fetch(`${newPokemon}`)

        if(data.ok){
            data.json().then(json => {
                return json
            })
        } else {
            console.log("HEWWO")
        }
    }


    useEffect(() => {
        const fetchData = async() => {

            if(abilityName == ""){
                return;
            }
            const newName = abilityName.toLowerCase();

            const data = await fetch(`${URL}${newName}`);
            if(data.ok){
                data.json().then(async json => {
                console.log(json);

                //Add Pokemon
                const pokemonArr = json.pokemon

                await Promise.all(pokemonArr.map(n => fetch(n.pokemon.url)))
                .then( async resp => await Promise.all(resp.map(r => r.json())))
                .then( json => {
                    setFoundPokemon(json)
                    console.log(foundPokemon)
                })


                //Unhide Elements
                setAbilityFound(true)
                })
            }else{

                //Hide Elements
                setAbilityFound(false)
            }
        }

        fetchData()
    }, [abilityName])


    return(
    <>
        <div className={`${props.theme} ${abilityFound} bg-Pokeball-Bottom text-slate-900 dark:bg-Duskball-Bottom dark:text-white w-full min-h-screen flex justify-center`}>
            <div className="flex flex-col items-center w-screen gap-5 pt-12">

                <div className="position: fixed min-w-screen min-h-screen border-l-Pokeball-Sides border-r-Pokeball-Sides dark:border-l-Duskball-Sides dark:border-r-Duskball-Sides sm:border-r-64 border-r-32 sm:border-l-64 border-l-32 pointer-events-none" ></div>
                
                <h1 className="text-6xl font-bold text-black dark:text-white text-center">Who's That Ability!</h1>
                <label>Enter your ability</label>
                <input id="abilityNameInput" type="text" placeholder="Enter an ability" className="dark:bg-slate-600 rounded-md border-black border"/>
                <button className="bg-slate-300 hover:bg-slate-400 border-black dark:bg-slate-600 dark:hover:bg-slate-700 border dark:border-white rounded-2xl p-1 cursor-pointer" onClick={handleNameChange}>Submit</button>
                
                <div className={`${abilityFound ? "grid" : "hidden"} text-center font-bold text-white underline grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 p-4 text-2xl sm:text-lg`}>

                    {foundPokemon.map((pokemon, index) => 

                    <div key={index} className="flex flex-col bg-Pokeball-Top dark:bg-Duskball-Circle text-white rounded-xl p-4">
                        <div>
                            <Link to={basePokemonPageURL + pokemon.name} >{pokemon.name}</Link>
                            <img className="m-auto" id="spriteIMG" src={pokemon.sprites.front_default}/>
                        </div>
                    </div>
                    )}

                </div>

            </div>
        </div>
    </>
    )
}

export default Abilities;