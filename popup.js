document.getElementById('fillForm').addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const defaultAnswerIndex = document.getElementById('defaultAnswer').value;
  
  if (!tab) {
    document.getElementById('status').textContent = 'Error: No active tab found';
    return;
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      args: [defaultAnswerIndex],
      function: fillForm
    });
    document.getElementById('status').textContent = 'Form filled successfully!';
  } catch (error) {
    document.getElementById('status').textContent = 'Error: ' + error.message;
  }
});

function fillForm(defaultAnswerIndex) {
  //Map the selected index to the corresponding answer text
  const answerTexts = [
    "Strongly Agree",
    "Agree",
    "Neutral",
    "Disagree",
    "Strongly Disagree"
  ];
  const selectedAnswer = answerTexts[defaultAnswerIndex];

  //Fill all the answerValueId selects
  for (let i = 0; i <= 22; i++) {
    const selectId = `answerValueId[${i}]`;
    const selectElement = document.getElementById(selectId);
    
    if (selectElement) {
      //Find and select the option that matches the selected answer
      for (let j = 0; j < selectElement.options.length; j++) {
        if (selectElement.options[j].text === selectedAnswer) {
          selectElement.selectedIndex = j;
          //Trigger change event if needed
          const event = new Event('change');
          selectElement.dispatchEvent(event);
          break;
        }
      }
    }
  }

  //Fill the comment fields
  const commentField = document.getElementById('comment');
  if (commentField) {
    commentField.value = 'Your enthusiasm and clear explanations made learning enjoyable. You created a supportive and engaging classroom environment. Thank you for being so approachable and encouraging!';
    const commentEvent = new Event('input', { bubbles: true });
    commentField.dispatchEvent(commentEvent);
  }

  const negativeCommentField = document.getElementById('negativeComment');
  if (negativeCommentField) {
    negativeCommentField.value = 'Nothing...';
    const negativeCommentEvent = new Event('input', { bubbles: true });
    negativeCommentField.dispatchEvent(negativeCommentEvent);
  }

  console.log(`TER form filled with ${selectedAnswer} for all questions`);
}