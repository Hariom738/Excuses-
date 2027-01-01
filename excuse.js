const excuses = [
    "My social battery just hit 0%.",
    "I already put my pajamas on. It’s over.",
    "Staring at my wall is taking longer than expected.",
    "My bed won’t let me leave.",
    "Mercury is in microwave.",
    "I’m allergic to outside today.",
    "My cat said I’m not allowed to go.",
    "I’m in witness protection for the evening.",
    "Installing a mandatory brain update.",
    "Fell into a Wikipedia rabbit hole. Tell my family I love them.",
    "My Wi-Fi is fine, I’m just buffering.",
    "My mouse ran out of clicks for the day.",
    "Trapped under a mountain of unread emails.",
    "My brain clocked out an hour ago.",
    "Running on vibes and zero caffeine today.",
    "Caught a sudden case of Friday-itis.",
    "Keyboard is broken; only types excuses today.",
    "Emotionally recovering from a fictional plot twist.",
    "My bank account said no.",
    "I already put my pajamas on. It’s over.",
    "I’m out of adulting points for the week.",
    "My Wi-Fi is fine, I’m just buffering."
];

function getExcuse(index){
    return excuses[index] || "No excuses found!";
}

function generateExcuse(){
    const index = Math.floor(Math.random() * excuses.length);
    document.getElementById("excuse").innerText = getExcuse(index);
    
}