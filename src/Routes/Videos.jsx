import { Cloudinary } from "@cloudinary/url-gen";
import { AdvancedVideo } from "@cloudinary/react";
import VideoPlayer from "../Components/VideoPlayer";

function Videos(props){

    const cld = new Cloudinary({
        cloud: {
            cloudName: "dkxvzboav"
        }
    })

    return(
    <div className={`${props.theme} bg-slate-50 text-slate-900 dark:bg-slate-800 dark:text-white w-full min-h-screen flex justify-center pt-12 overflow-hidden`}>
        <div className="flex flex-col items-center max-w-3xl gap-5">
            <h1 className="text-6xl font-bold text-black dark:text-white text-center">Video Page</h1>
            <VideoPlayer videoURL='videoplayback_lpqhcy'/>
            <VideoPlayer videoURL='videoplayback_1_j5x44f'/>
            <VideoPlayer videoURL='videoplayback_2_etki73'/>
            <VideoPlayer videoURL='videoplayback_3_x4ilsc'/>
            <VideoPlayer videoURL='videoplayback_4_kra7ra'/>
            <VideoPlayer videoURL='videoplayback_5_abhdvf'/>
            <VideoPlayer videoURL='videoplayback_6_cvaien'/>
            <VideoPlayer videoURL='videoplayback_7_fk3ehe'/>
            <VideoPlayer videoURL='videoplayback_8_ysoedw'/>
            <VideoPlayer videoURL='videoplayback_9_yusygq'/>
            <div className="bg-Duskball-Sides min-h-20 min-w-screen"></div>
        </div>
    </div>

    )
}

export default Videos;