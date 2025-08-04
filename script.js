
const quizData = {
  "Musical Intelligence": [
    { question: "Do you often identify if the vocals in a music is offbeat or not.", answer: "Yes" },
    { question: "You express yourself through music.", answer: "Yes" },
    { question: "Do you constantly create rhythms and beats in your mind?", answer: "Yes" },
    { question: "Do you appreciate music and able to understand them deeply.", answer: "Yes" },
    { question: "You listen to music for every situation or every emotions you feel.", answer: "Yes" },
    { question: "You get goose bumps when you hear music.", answer: "Yes" },
    { question: "You can identify the songs quickly by the instruments.", answer: "Yes" },
    { question: "Can you easily remember musical information?", answer: "Yes" },
    { question: "You learn/understand things through music rather than an explanation.", answer: "Yes" },
    { question: "You are able to hear and recognize patterns in music easily.", answer: "Yes" }
  ],
  "Kinesthetic Intelligence": [
    { question: "I enjoy working out or being physically active every day.", answer: "Yes" },
    { question: "I get bored when I have to sit still for a long time.", answer: "Yes" },
    { question: "I prefer doing physical activities over reading or watching.", answer: "Yes" },
    { question: "I'm good at sports or physical games.", answer: "Yes" },
    { question: "I enjoy dancing, acting, or performing on stage.", answer: "Yes" },
    { question: "I pick up physical task easily.", answer: "Yes" },
    { question: "I enjoy outdoor activities like hiking, cycling, or running.", answer: "Yes" },
    { question: "I use movement or gestures to help me think.", answer: "Yes" },
    { question: "I'm more focused when I'm doing something physically.", answer: "Yes" },
    { question: "I like learning things by trying them out myself.", answer: "Yes" }
  ],
  "Naturalistic Intelligence": [
    { question: "I’m interested in learning about plants and animals.", answer: "Yes" },
    { question: "You enjoy hearing birds or animal sounds", answer: "Yes" },
    { question: "I’m very fond to explore more about nature", answer: "Yes" },
    { question: "You prefer to use plastics", answer: "No" },
    { question: "I think cutting trees for human use is selfish", answer: "Yes" },
    { question: "I spend my routine time to water the plants", answer: "Yes" },
    { question: "Trees are having major role in forest", answer: "Yes" },
    { question: "Crocodile belongs to reptile family", answer: "Yes" },
    { question: "Do natural disaster like flood, earthquakes etc…affect natural resources", answer: "Yes" },
    { question: "Do you think nature is slowly destroyed by human creation?", answer: "Yes" }
  ],
  "Verbal-Linguistic Intelligence": [
    { question: "What is the synonym of 'happy'?", options: ["Sad", "Angry", "Joyful", "Crying"], answer: "Joyful" },
    { question: "Which word is an odd one out?", options: ["Banana", "Apple", "Potato", "Mango"], answer: "Potato" },
    { question: "What does the idiom, 'spill the beans' mean?", options: ["cook beans", "drop food", "share a secret", "fall asleep"], answer: "share a secret" },
    { question: "Rearrange: quickly/the/ran/boy", options: ["Quickly the boy ran", "Ran quickly the boy", "The boy ran quickly", "The quickly boy ran"], answer: "The boy ran quickly" },
    { question: "What is the past tense of swim?", options: ["swam", "swimming", "swimmed", "swum"], answer: "swam" },
    { question: "What is the homophone for 'pair'?", options: ["Pare", "Pear", "Pare & pear", "None"], answer: "Pare & pear" },
    { question: "Find error: 'It’s raining today'", options: ["Raining", "It’s", "Today", "None"], answer: "None" },
    { question: "Opposite of 'expand' is", options: ["Extend", "Enlarge", "Shrink", "Multiply"], answer: "Shrink" },
    { question: "The word 'quickly' comes under which part of speech?", options: ["Noun", "Adjective", "Verb", "Adverb"], answer: "Adverb" },
    { question: "Find out the collective noun: 'The players played well in the team'", options: ["Players", "Team", "Played", "None"], answer: "Team" }
  ],
  "Intrapersonal Intelligence": [
    { question: "I understand my strength and weakness.", answer: "Yes" },
    { question: "I can describe my emotions accurately.", answer: "Yes" },
    { question: "I can control my emotions in difficult situations.", answer: "Yes" },
    { question: "I stay calm under pressure and manage stress effectively.", answer: "Yes" },
    { question: "I take time to process my feelings before reacting.", answer: "Yes" },
    { question: "I adjust my behaviour depending on the group I am with.", answer: "Yes" },
    { question: "I can motivate others to work towards their goal.", answer: "Yes" },
    { question: "I remain calm and collected when handling group conflicts.", answer: "Yes" },
    { question: "I take responsibility for my actions and decisions in social situations.", answer: "Yes" },
    { question: "I find healthy ways to cope with negative emotions.", answer: "Yes" }
  ],
  "Interpersonal Intelligence": [
    { question: "I can notice when my friends are feeling down, even if they don’t say anything.", answer: "Yes" },
    { question: "I enjoy helping others in solving their problems.", answer: "Yes" },
    { question: "I often feel put myself in others people’s shoes to understand their feelings.", answer: "Yes" },
    { question: "I can clearly explain my thoughts and feelings to others.", answer: "Yes" },
    { question: "I’m good at resolving conflicts between people.", answer: "Yes" },
    { question: "I can easily make new friends and build relationship.", answer: "Yes" },
    { question: "I set personal goals and work towards achieving them.", answer: "Yes" },
    { question: "I stay focused on my long term objections even when forced with challenges.", answer: "Yes" },
    { question: "I believe in my ability to improve and grow overtime.", answer: "Yes" },
    { question: "I can spend alone without feeling uncomfortable.", answer: "Yes" }
  ],
  "Logical Intelligence": [
    { question: "27 minutes before 7’o clock, is 33 minutes past 5’o clock.", answer: "False" },
    { question: "Jack has 48 dollars, if he borrows 57 from Jane and 15 from Jill, he’ll be having 120 dollars.", answer: "True" },
    { question: "If you leave the letter at same order, but rearrange the space in the phrase 'them eats on', it can be read as ‘theme at son’.", answer: "True" },
    { question: "9 chicks, 2 dogs, 3 cats have total of 40 legs.", answer: "False" },
    { question: "16 hours to 1 day is equal to 20 days to June length.", answer: "True" },
    { question: "If blueberry cost more than strawberry, and blueberry cost less than raspberry, and raspberry cost more than both. Then statement 3 is?", answer: "True" },
    { question: "The pair 27:9 is similar to the pair 8:4.", answer: "True" },
    { question: "Smriti walks 70m S, then R 70m, then L 60m, then L 70m. She's 135m from start.", answer: "False" },
    { question: "In a certain code, ‘animals’ is ‘slamina’. 'online' would be ‘enlino’.", answer: "False" },
    { question: "The words auctioned, education, and cautioned use the same letters.", answer: "True" }
  ]
};

// same logic as before follows...
