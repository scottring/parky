import type { Visualization, VisualizationCategory } from '@/types';

export const VISUALIZATIONS: Visualization[] = [
  {
    id: 'calm-breathing',
    title: 'Calm Breathing',
    description: 'A gentle guided breathing exercise to reduce anxiety and promote relaxation.',
    category: 'relaxation',
    durationMinutes: 5,
    audioUrl: '/audio/visualizations/calm-breathing.mp3',
    transcript: `
      Find a comfortable position and close your eyes if you wish.
      We'll begin with slow, deep breaths.
      Breathe in slowly through your nose for 4 counts... 1, 2, 3, 4.
      Hold gently for 4 counts... 1, 2, 3, 4.
      Exhale slowly through your mouth for 6 counts... 1, 2, 3, 4, 5, 6.
      Continue this pattern, feeling your body relax with each breath.
      Notice the tension leaving your shoulders, your jaw, your hands.
      You are safe. You are calm. You are in control.
    `,
    thumbnailUrl: '/images/visualizations/calm-breathing.jpg',
    pdFocus: ['anxiety', 'tremor'],
    isActive: true,
    sortOrder: 1,
  },
  {
    id: 'peaceful-garden',
    title: 'Peaceful Garden Walk',
    description: 'Imagine yourself walking through a beautiful, serene garden.',
    category: 'relaxation',
    durationMinutes: 10,
    audioUrl: '/audio/visualizations/peaceful-garden.mp3',
    transcript: `
      Picture yourself standing at the entrance of a beautiful garden.
      The sun is warm but not too hot, and a gentle breeze caresses your skin.
      You begin walking on a smooth, even path. Your steps are steady and confident.
      Colorful flowers line the pathway - roses, lavender, and wildflowers.
      Their sweet fragrance fills the air. You breathe deeply and feel at peace.
      Birds sing softly in the trees above. Water trickles from a nearby fountain.
      You find a comfortable bench and sit down, feeling completely relaxed.
      This is your safe place. You can return here whenever you need peace.
    `,
    thumbnailUrl: '/images/visualizations/peaceful-garden.jpg',
    pdFocus: ['anxiety', 'confidence'],
    isActive: true,
    sortOrder: 2,
  },
  {
    id: 'body-scan-relaxation',
    title: 'Body Scan Relaxation',
    description: 'Progressive relaxation focusing on releasing tension throughout your body.',
    category: 'relaxation',
    durationMinutes: 15,
    audioUrl: '/audio/visualizations/body-scan.mp3',
    transcript: `
      Lie down or sit comfortably. Close your eyes.
      We'll move through each part of your body, releasing tension.
      Start with your feet. Notice any tension there. Let it go.
      Move to your ankles and calves. Feel them relax and become heavy.
      Your knees and thighs. Let any stiffness melt away.
      Your hips and lower back. Allow them to sink into the surface beneath you.
      Your stomach and chest. Breathe deeply. Release all tightness.
      Your shoulders - often where we hold stress. Let them drop and soften.
      Your arms, wrists, and hands. Let them become loose and relaxed.
      Your neck and jaw. Unclench. Let your tongue rest gently.
      Your face - forehead, eyes, cheeks. Smooth and peaceful.
      Your whole body is now relaxed, heavy, and at peace.
    `,
    thumbnailUrl: '/images/visualizations/body-scan.jpg',
    pdFocus: ['rigidity', 'anxiety'],
    isActive: true,
    sortOrder: 3,
  },
  {
    id: 'sleep-preparation',
    title: 'Peaceful Sleep Journey',
    description: 'Prepare your mind and body for restful sleep.',
    category: 'sleep',
    durationMinutes: 12,
    audioUrl: '/audio/visualizations/sleep-journey.mp3',
    transcript: `
      You're in a cozy, comfortable place. The lights are dim and warm.
      Your bed feels soft and inviting. The sheets are cool and smooth.
      Outside, the night is quiet and peaceful. Stars twinkle in the sky.
      You feel safe and protected. All the day's worries drift away.
      Your breathing slows naturally. Each breath brings deeper relaxation.
      Imagine yourself floating gently on a calm, warm sea.
      The gentle waves rock you softly, like being cradled.
      You're drifting toward deep, restorative sleep.
      Tomorrow will bring new energy, new possibilities.
      But for now, rest. Sleep. Heal.
    `,
    thumbnailUrl: '/images/visualizations/sleep-journey.jpg',
    pdFocus: ['sleep', 'anxiety'],
    isActive: true,
    sortOrder: 4,
  },
  {
    id: 'confident-movement',
    title: 'Confident Movement',
    description: 'Visualize yourself moving with ease and confidence.',
    category: 'movement',
    durationMinutes: 8,
    audioUrl: '/audio/visualizations/confident-movement.mp3',
    transcript: `
      See yourself standing tall. Your posture is strong and balanced.
      You take a step forward. It's smooth, confident, purposeful.
      Your arms swing naturally at your sides. Your stride is steady.
      You're walking through your home, moving with grace.
      Each step feels natural. Your body knows what to do.
      You reach for something on a shelf. Your arm extends smoothly.
      Your fingers grasp the object with precision and control.
      You turn and walk to another room. No hesitation. Pure confidence.
      Your body responds to your intentions fluidly.
      You feel strong. You feel capable. You feel in control.
    `,
    thumbnailUrl: '/images/visualizations/confident-movement.jpg',
    pdFocus: ['confidence', 'rigidity'],
    isActive: true,
    sortOrder: 5,
  },
  {
    id: 'pain-relief',
    title: 'Comfort and Ease',
    description: 'Visualization for managing discomfort and promoting physical ease.',
    category: 'pain_management',
    durationMinutes: 10,
    audioUrl: '/audio/visualizations/comfort-ease.mp3',
    transcript: `
      Close your eyes and take three deep, slow breaths.
      Imagine a warm, golden light above your head.
      This light is healing, soothing, comforting.
      Watch as it slowly descends, surrounding your head.
      It melts any tension, any discomfort it touches.
      The light moves down through your neck, your shoulders.
      Wherever it goes, it brings comfort and relief.
      It flows down your arms, warming and soothing.
      Through your chest and back, releasing any tightness.
      Down through your hips, your legs, to your feet.
      Your entire body is now bathed in this healing light.
      You feel comfortable. You feel at ease. You feel well.
    `,
    thumbnailUrl: '/images/visualizations/comfort-ease.jpg',
    pdFocus: ['rigidity', 'anxiety'],
    isActive: true,
    sortOrder: 6,
  },
  {
    id: 'self-compassion',
    title: 'Self-Compassion Meditation',
    description: 'Cultivate kindness and acceptance toward yourself.',
    category: 'self_efficacy',
    durationMinutes: 10,
    audioUrl: '/audio/visualizations/self-compassion.mp3',
    transcript: `
      Settle into a comfortable position and close your eyes.
      Place your hand over your heart if you wish.
      Feel the warmth of your own touch.
      Say to yourself: "May I be kind to myself."
      "May I accept myself as I am in this moment."
      "May I be patient with my body and its changes."
      "May I find peace with what I cannot control."
      "May I celebrate the strength I show each day."
      Living with Parkinson's takes courage. You have that courage.
      You are more than your symptoms. You are whole.
      You are worthy of love, especially from yourself.
      Carry this kindness with you throughout your day.
    `,
    thumbnailUrl: '/images/visualizations/self-compassion.jpg',
    pdFocus: ['confidence', 'anxiety'],
    isActive: true,
    sortOrder: 7,
  },
  {
    id: 'morning-energy',
    title: 'Energizing Morning Start',
    description: 'Gentle visualization to start your day with energy and positivity.',
    category: 'self_efficacy',
    durationMinutes: 7,
    audioUrl: '/audio/visualizations/morning-energy.mp3',
    transcript: `
      It's a new day. You're waking gently, naturally.
      Sunlight filters softly into the room.
      Take a deep breath. Feel the fresh energy of morning.
      Slowly stretch your fingers and toes. Feel your body awakening.
      Today holds possibilities. New moments. New joys.
      Picture yourself moving through your morning routine with ease.
      Getting dressed. Eating breakfast. Starting your activities.
      Each task flows naturally into the next.
      You have the energy you need for this day.
      You have the strength you need for this day.
      Open your eyes when you're ready and greet this new day.
    `,
    thumbnailUrl: '/images/visualizations/morning-energy.jpg',
    pdFocus: ['confidence', 'rigidity'],
    isActive: true,
    sortOrder: 8,
  },
];

export const VISUALIZATION_CATEGORIES: Record<VisualizationCategory, { name: string; description: string; icon: string }> = {
  relaxation: {
    name: 'Relaxation',
    description: 'Calm your mind and reduce stress',
    icon: 'spa',
  },
  sleep: {
    name: 'Sleep',
    description: 'Prepare for restful sleep',
    icon: 'moon',
  },
  pain_management: {
    name: 'Comfort',
    description: 'Manage discomfort and tension',
    icon: 'heart',
  },
  movement: {
    name: 'Movement',
    description: 'Visualize confident, fluid movement',
    icon: 'activity',
  },
  self_efficacy: {
    name: 'Self-Compassion',
    description: 'Build confidence and self-acceptance',
    icon: 'smile',
  },
};

export function getVisualizationsByCategory(category: VisualizationCategory): Visualization[] {
  return VISUALIZATIONS.filter(v => v.category === category && v.isActive);
}

export function getVisualizationById(id: string): Visualization | undefined {
  return VISUALIZATIONS.find(v => v.id === id);
}
