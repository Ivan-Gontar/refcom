export enum RouteName {
  Home = "home",
  Registration = "registration",
  Statement = "statement",
  Media = "media",
  Claim = "claim",
  NotFound = "notFound",
}

export enum RoutePath {
  Home = "/",
  Registration = `/${RouteName.Registration}/`,
  Statement = `/${RouteName.Statement}/`,
  Media = `/${RouteName.Media}/`,
  Claim = `/${RouteName.Claim}/`,
}
