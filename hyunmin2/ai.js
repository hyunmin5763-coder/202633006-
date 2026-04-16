const chatHistory = [
 {
  role: "system",
  content: "너는학생에게친절하게설명해주는AI 선생님이야."
}
];
async function sendToGPT() {
 const inputBox = document.getElementById("userInput");
 const responseBox = document.getElementById("gptResponse");
 const input = inputBox.value.trim();
 if (input === "") {
  alert("질문을입력하세요.");
  return;
 }
 chatHistory.push({
  role: "user",
  content: input
 });
 responseBox.innerText = "응답을생성하는중입니다...";
 try {
  const response = await fetch("/chat", {
   method: "POST",
   headers: {
    "Content-Type": "application/json"
   },
   body: JSON.stringify({
    messages: chatHistory
   })
  });
  const data = await response.json();
  const reply = data.reply.content;
  chatHistory.push({
   role: "assistant",
   content: reply
  });
  responseBox.innerText = reply;
  inputBox.value = "";
 } catch (error) {
  responseBox.innerText = "오류가발생했습니다: "+ 
error.message;
 }
}