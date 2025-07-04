export interface MessageFeedback {
  [id: string]: Feedback | null;
}

export enum Feedback {
  Like = "like",
  Dislike = "dislike",
}
