from django.shortcuts import render
import os
from django.conf import settings

def index(request):
    hero_frames_dir = os.path.join(settings.BASE_DIR, 'static', 'images', 'hero_frames')
    
    # Get all jpg files in the directory and sort them
    try:
        frames = sorted([f for f in os.listdir(hero_frames_dir) if f.endswith('.jpg')])
    except FileNotFoundError:
        frames = []
        
    context = {
        'hero_frames': frames,
        'frame_count': len(frames),
    }
    return render(request, 'landing/index.html', context)
