const BASE_URL = "https://image.tmdb.org/t/p/w500";

export const getActorImage = (actor) => {
  if (actor.profile_path) {
    return `${BASE_URL}${actor.profile_path}`;
  }

  if (actor.gender === 1) {
    return "https://media.istockphoto.com/id/2212478701/vector/monochrome-female-silhouette-with-short-hair.jpg?s=612x612&w=0&k=20&c=Q_6Z6fOgbLwV3lBeCOYybXNNkkeTj8bjUMlIcy8aGtI=";
  }

  if (actor.gender === 2) {
    return "https://media.istockphoto.com/id/2212478723/vector/gray-silhouette-avatar-for-male-profile-picture.jpg?s=612x612&w=0&k=20&c=FYTHRl2KzZkJcrQplAyub6mgRaa6dBMFSqTJhlgfjhg=";
  }

  return "https://dentistry.osu.edu/sites/default/files/styles/square_1x1/public/2024-08/PlaceholderBuckeyeLeaf.jpg?h=a7e6d17b&itok=6_ViCewE";
};
