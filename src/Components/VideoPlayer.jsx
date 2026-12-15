import { useEffect, useRef } from "react";

function VideoPlayer(props){
    const cloudinaryRef = useRef();
    const videoRef = useRef();

    useEffect(() => {
        if (cloudinaryRef.current) return;
        cloudinaryRef.current = window.cloudinary;
        cloudinaryRef.current.videoPlayer(videoRef.current, {
            cloud_name: 'dkxvzboav'
        })
    }, []);

    return(
        <div className={`${props.theme} z-0 mb-5 border-2 border-Pokeball-Top dark:border-Duskball-Circle`}>
            <video
                ref={videoRef}
                data-cld-public-id={props.videoURL}
                width={window.innerWidth / 2}
                controls
            />
        </div>
    );
}

export default VideoPlayer;