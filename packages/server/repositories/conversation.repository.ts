//Implementation detail
//conversationId -> lastResponseId
const conversations = new Map<string, string>();

export const conversationRepository = {
   getLastResponseId,
   setLastResponseId,
};

function getLastResponseId(conversationId: string) {
   return conversations.get(conversationId);
}

function setLastResponseId(conversationId: string, responseId: string) {
   return conversations.set(conversationId, responseId);
}
