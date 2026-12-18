/* ==========================================================================
   QUIZ SETTINGS. This is the only file you need to edit to change the quizzes.

   Add a round:   ['question video link', 'answer video link', 'round name (optional)'],
   Add a quiz:    copy a whole { ... } block below and give it a new id and title.
   Links:         a YouTube link (youtube.com/watch?v=..., youtu.be/...),
                  or a direct link to a video file ending in .mp4 (or .webm),
                  for example a GitHub release link:
                  https://github.com/<user>/<repo>/releases/download/<tag>/round1.mp4
                  You can mix both kinds in one quiz.
   Open a quiz directly:  quiz.html#top2000   (the id after the #)

   After editing: git add . , git commit -m "Update quiz" , git push
   ========================================================================== */

const SITE = {
  names: ['Ted', 'Jan'],            // shown playfully on top
  title: 'Quiz night',              // shown when there is more than one quiz
  subtitle: 'Choose a quiz to begin.'
};

const QUIZZES = [
  {
    id: 'top2000',
    title: 'Top 2000 Quiz',
    subtitle: '10 rounds. Pick a round to begin.',
    rounds: [
      ['https://rumble.com/v7k4nhq-quiz-round-1.html', 'https://rumble.com/v7k4ndg-quiz-round-1-answers.html'],
      ['https://vimeo.com/manage/videos/1256484433/4272e5bffb', 'https://vimeo.com/manage/videos/1256484433/4272e5bffb'],
      ['PASTE QUESTION LINK', 'PASTE ANSWER LINK'],
      ['PASTE QUESTION LINK', 'PASTE ANSWER LINK'],
      ['PASTE QUESTION LINK', 'PASTE ANSWER LINK'],
      ['PASTE QUESTION LINK', 'PASTE ANSWER LINK'],
      ['PASTE QUESTION LINK', 'PASTE ANSWER LINK'],
      ['PASTE QUESTION LINK', 'PASTE ANSWER LINK'],
      ['PASTE QUESTION LINK', 'PASTE ANSWER LINK'],
      ['PASTE QUESTION LINK', 'PASTE ANSWER LINK']
    ]
  }

  /* A second quiz: remove the comment marks, add a comma after the block above, and fill in the links.
  ,{
    id: 'film',
    title: 'Film Quiz',
    subtitle: '5 rounds.',
    rounds: [
      ['PASTE QUESTION LINK', 'PASTE ANSWER LINK', 'Opening scenes'],
      ['PASTE QUESTION LINK', 'PASTE ANSWER LINK', 'Soundtracks']
    ]
  }
  */
];
