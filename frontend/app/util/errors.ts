export const getErrorMessage = (response: any) => {
    if (response.message) {
        const messages = Array.isArray(response.message) ? response.message : [response.message];
        return messages.map((message: string) => formatErrorMessage(message)).join(", ");
    }
    return "Unknown error occured.";
};
const formatErrorMessage = (message: string) => {
    return message.charAt(0).toUpperCase() + message.slice(1);
}