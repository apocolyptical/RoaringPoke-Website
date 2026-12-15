import { useState, useEffect } from "react";
import { useParams } from "react-router";

function Pokemon(props){
    const params = useParams()
    const URL = `https://pokeapi.co/api/v2/pokemon/`;

    const [pokeName, setPokeName] = useState(params.pokeName);
    const [pokemonFound, setPokemonFound] = useState("pokemonNotFound");
    const [abilityArr, setAbilityArr] = useState([]);
    const [typeArr, setTypeArr] = useState([]);

    function handleNameChange(){
        setPokeName(document.getElementById("pokeName").value)
    }

    function getAbilities(abilities){
        return ` ${abilities.ability.name}`;
    }

    function getTypes(types){
        return ` ${types.type.name}`;
    }

    useEffect(() => {
        const fetchData = async() => {

            if(pokeName == ""){
                return
            }
            const newName = pokeName.toLowerCase();

            const data = await fetch(`${URL}${newName}`);
            if(data.ok){
                data.json().then(json => {
                console.log(json);
                
                //Add Name
                const name = json.name
                document.getElementById("pokemonName").textContent = name

                //Add Sprite
                const sprite = json.sprites.front_default
                document.getElementById("spriteIMG").src = sprite;

                //Add Abilities
                //const newAbilityArr = json.abilities
                //
                //await Promise.all(abilityArr.map(n => fetch(n.ability.url)))
                //.then( async resp => await Promise.all(resp.map(r => r.json())))
                //.then( json => {
                    //setAbilityArr(json)
                    //console.log(abilityArr)
                //})

                const abilityArray = json.abilities;
                let abilities = abilityArray.map(getAbilities);
                setAbilityArr(abilities)
                
                // Set Stats
                const statArray = json.stats
                document.getElementById("healthText").textContent = `Health: ${statArray[0].base_stat}`
                document.getElementById("attackText").textContent = `Attack: ${statArray[1].base_stat}`
                document.getElementById("defenseText").textContent = `Defense: ${statArray[2].base_stat}`
                document.getElementById("sAttackText").textContent = `S.Attack: ${statArray[3].base_stat}`
                document.getElementById("sDefenseText").textContent = `S.Defense: ${statArray[4].base_stat}`
                document.getElementById("speedText").textContent = `Speed: ${statArray[5].base_stat}`

                // Set Type
                const typeArray = json.types;
                let newTypes = typeArray.map(getTypes)
                setTypeArr(newTypes)

                // Set Weight and Height
                const newWeight = (json.weight / 10)
                const newHeight = (json.height / 10)
                document.getElementById("weightText").textContent = `Weight: ${newWeight} Kg`
                document.getElementById("heightText").textContent = `Height: ${newHeight} M`

                //Unhide Elements
                setPokemonFound("pokemonFound")
                })
            }else{

                //Remove Name
                document.getElementById("pokemonName").textContent = ""

                //Remove Sprite
                document.getElementById("spriteIMG").src = null;

                //Remove Abilities
                document.getElementById("abilitiesText").textContent = ""

                //Hide Elements
                setPokemonFound("pokemonNotFound")
            }
        }
        fetchData()
    }, [pokeName])

    return(
    <>
        <div className={`${props.theme} ${pokemonFound} bg-Pokeball-Bottom text-slate-900 dark:bg-Duskball-Bottom dark:text-white w-full min-h-screen flex justify-center`}>
            <div className="flex flex-col items-center w-screen gap-5 pt-12">

                <div className="position: fixed min-w-screen min-h-screen border-l-Pokeball-Sides border-r-Pokeball-Sides dark:border-l-Duskball-Sides dark:border-r-Duskball-Sides sm:border-r-64 border-r-32 sm:border-l-64 border-l-32 pointer-events-none" ></div>
                
                <h1 className="text-6xl font-bold text-black dark:text-white text-center">Who's That Pokemon!</h1>
                <label>Enter your pokemon's name</label>
                <input id="pokeName" type="text" placeholder="Enter a pokemon" className="dark:bg-slate-600 rounded-md border-black border"/>
                <button className="bg-slate-300 hover:bg-slate-400 border-black dark:bg-slate-600 dark:hover:bg-slate-700 border dark:border-white rounded-2xl p-1 cursor-pointer" onClick={handleNameChange}>Submit</button>
                
                <div className="hidden pokemonFound:grid text-center font-bold text-white underline grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 p-4 text-2xl sm:text-lg">

                    <div className="flex flex-col bg-Pokeball-Top dark:bg-Duskball-Circle text-white rounded-xl p-4">Name
                        <div >
                            <p id="pokemonName"></p>
                        </div>
                    </div>

                    <div className="flex flex-col bg-Pokeball-Top dark:bg-Duskball-Circle text-white rounded-xl p-4 items-center">Sprite
                        <div>
                            <img id="spriteIMG" src={null}/>
                        </div>
                    </div>

                    <div className="flex flex-col bg-Pokeball-Top dark:bg-Duskball-Circle text-white rounded-xl p-4 items-center">Abilities
                        <div>

                           {abilityArr.map((ability, index) => 
                        
                                <p key={index}>{ability}</p>
                            )}

                        </div>
                    </div>

                    <div className="flex flex-col bg-Pokeball-Top dark:bg-Duskball-Circle text-white rounded-xl p-4 items-center">Stats
                        <div>
                            <p id="healthText"></p>
                            <p id="attackText"></p>
                            <p id="defenseText"></p>
                            <p id="sAttackText"></p>
                            <p id="sDefenseText"></p>
                            <p id="speedText"></p>
                        </div>
                    </div>

                    <div className="flex flex-col bg-Pokeball-Top dark:bg-Duskball-Circle text-white rounded-xl p-4 items-center">Types
                        <div>
                            
                            {typeArr.map((type, index) => 
                        
                                <p key={index}>{type}</p>
                            )}

                        </div>
                    </div>

                    <div className="flex flex-col bg-Pokeball-Top dark:bg-Duskball-Circle text-white rounded-xl p-4 items-center">Physical Traits
                        <div>
                            <p id="heightText"></p>
                            <p id="weightText"></p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </>
    )
}

export default Pokemon;