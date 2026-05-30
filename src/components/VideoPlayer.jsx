import { useState } from 'react';
import ReactPlayer from 'react-player';

const FALLBACK_VIDEOS = [
  'https://www.youtube.com/watch?v=Ke90Tje7VS0',
  'https://www.youtube.com/watch?v=w7ejDZ8SWv8',
  'https://www.youtube.com/watch?v=SQCfOJXW3S4',
  'https://www.youtube.com/watch?v=4UZq5KNt1sY',
  'https://www.youtube.com/watch?v=1Rs2ND1ryYc',
  'https://www.youtube.com/watch?v=Oz8b0sY6eXU',
  'https://www.youtube.com/watch?v=8mAITcNt810',
  'https://www.youtube.com/watch?v=Z5i2QZ3cQSw',
  'https://www.youtube.com/watch?v=Jpp4jQt7Y8k',
  'https://www.youtube.com/watch?v=4HMU9J1L6iI',
];

function getVideoUrl(url, index) {
  if (url && ReactPlayer.canPlay(url)) return url;
  return FALLBACK_VIDEOS[index % FALLBACK_VIDEOS.length];
}

export default function VideoPlayer({ url, title, index = 0 }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const videoUrl = getVideoUrl(url, index);

  return (
    <div className="relative bg-surface-950 rounded-xl overflow-hidden">
      <div className="aspect-video">
        <ReactPlayer
          url={videoUrl}
          width="100%"
          height="100%"
          playing={playing}
          muted={muted}
          volume={volume}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          controls
          config={{
            youtube: {
              playerVars: {
                modestbranding: 1,
                rel: 0,
              },
            },
          }}
        />
      </div>
    </div>
  );
}
