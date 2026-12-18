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
      ['https://vimeo.com/manage/videos/1256523337', 'https://vimeo.com/manage/videos/1256523336', 'Round 1 - Intros'], /* Round 1 */
      ['https://vimeo.com/manage/videos/1256523335', 'https://vimeo.com/manage/videos/1256523334', 'Round 2 - Woordslang'], /* Round 2 */
      ['https://vimeo.com/manage/videos/1256523566', 'https://vimeo.com/manage/videos/1256523553', 'Round 3 - Clip ander liedje'], /* Round 3 */
      ['https://vimeo.com/manage/videos/1256523856', 'https://vimeo.com/manage/videos/1256523802', 'Round 4 - GenZ of Millennial'], /* Round 4 */
      ['https://vimeo.com/manage/videos/1256523965', 'https://vimeo.com/manage/videos/1256523903', 'Round 5 - Normaal rondje'], /* Round 5 */
      ['https://vimeo.com/manage/videos/1256524206', 'https://vimeo.com/manage/videos/1256524087', 'Round 6 - Vlaggen'], /* Round 6 */
      ['https://vimeo.com/manage/videos/1256524365', 'https://vimeo.com/manage/videos/1256524300', 'Round 7 - Hall of Fame'], /* Round 7 */
      ['https://vimeo.com/manage/videos/1256524606', 'https://vimeo.com/manage/videos/1256524532', 'Round 8 - Buckets'], /* Round 8 */
      ['https://vimeo.com/manage/videos/1256524792', 'https://vimeo.com/manage/videos/1256524746', 'Round 9 - Artiesten en hun Bands'], /* Round 9 */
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
