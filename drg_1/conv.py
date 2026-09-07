import os
import subprocess

# Paths
VIDEO_DIR = "./public/videos"
AUDIO_DIR = "./public/audio"

# Supported video formats
EXTENSIONS = (".mp4", ".mkv", ".webm", ".mov", ".avi")

def convert_videos_to_mp3():
    os.makedirs(AUDIO_DIR, exist_ok=True)

    if not os.path.exists(VIDEO_DIR):
        print(f"Error: {VIDEO_DIR} not found.")
        return

    files = [f for f in os.listdir(VIDEO_DIR) if f.lower().endswith(EXTENSIONS)]

    if not files:
        print(f"No video files found in {VIDEO_DIR}")
        return

    print(f"Found {len(files)} video(s). Converting to MP3...\n")

    for filename in sorted(files):
        name_without_ext = os.path.splitext(filename)[0]
        input_video_path = os.path.join(VIDEO_DIR, filename)
        output_audio_path = os.path.join(AUDIO_DIR, f"{name_without_ext}.mp3")

        # ffmpeg command: -vn disables video, -q:a 0 sets best VBR mp3 quality
        command = [
            "ffmpeg",
            "-y",  # Overwrite output if exists
            "-i", input_video_path,
            "-vn",
            "-acodec", "libmp3lame",
            "-q:a", "0",
            output_audio_path
        ]

        try:
            subprocess.run(command, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
            print(f"✓ Converted: {filename} -> {name_without_ext}.mp3")
        except subprocess.CalledProcessError:
            print(f"✗ Failed to convert: {filename}")
        except FileNotFoundError:
            print("Error: 'ffmpeg' is not installed or not in your system PATH.")
            print("Install ffmpeg or use 'pip install moviepy' as an alternative.")
            break

    print("\nConversion finished!")

if __name__ == "__main__":
    convert_videos_to_mp3()