const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

export const formatPostDate = (date: string) => dateFormat.format(new Date(date));
