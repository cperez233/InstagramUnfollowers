export const INSTAGRAM_HOSTNAME = "www.instagram.com";
export const UNFOLLOWERS_PER_PAGE = 50;

// The app id Instagram's own web frontend sends on its private REST API
// calls (e.g. /api/v1/friendships/<id>/following/). Required or these
// endpoints behave inconsistently; it is not a secret, just an identifier
// for "the instagram.com web client" and is safe to keep public.
export const INSTAGRAM_WEB_APP_ID = "936619743392459";
export const INSTAGRAM_ASBD_ID = "129477";

// The persisted GraphQL query instagram.com's own Unfollow button runs
// (fb_api_req_friendly_name "usePolarisUnfollowMutation"). Instagram can rotate
// this id on a deploy; if unfollows start failing with a GraphQL error, capture
// the button's /api/graphql request in DevTools and update it here.
export const INSTAGRAM_UNFOLLOW_DOC_ID = "27789106940691111";
export const INSTAGRAM_UNFOLLOW_FRIENDLY_NAME = "usePolarisUnfollowMutation";

// Page-count safety caps for loading the viewer's own following and followers lists
// (see utils/utils.ts and main.tsx). Instagram serves the followers list in
// small, server-controlled chunks (observed ~12-25 users/page, ignoring the
// `count` we request), so followers needs a much higher cap to finish.
export const FOLLOWING_PAGE_SAFETY_LIMIT = 250;
export const FOLLOWERS_PAGE_SAFETY_LIMIT = 1500;
// How many accounts are checked per request when asking Instagram, in bulk,
// which followed accounts follow back.
export const FRIENDSHIP_STATUS_BATCH_SIZE = 50;
// Asking Instagram for each followed account's friendship status costs one
// request per followed account; walking the followers list costs roughly one
// per 12-25 followers and fails as a whole if any page fails. The per-account
// check is used whenever following * this factor <= followers.
export const FRIENDSHIP_STATUS_COST_FACTOR = 10;
// Used when the follower count can't be loaded.
export const FRIENDSHIP_STATUS_MAX_FOLLOWING = 1500;
// The followers walk only counts as complete if it loaded at least this share
// of the viewer's follower count.
export const FOLLOWERS_LOADED_MIN_RATIO = 0.97;
// A long safety sleep is taken once every this many scan requests.
export const CHECKS_BEFORE_LONG_SLEEP = 15;
export const RATE_LIMIT_COOLDOWN_SECONDS = 30;
export const WHITELISTED_RESULTS_STORAGE_KEY = "iu_whitelisted-results";
export const TIMINGS_STORAGE_KEY = "iu_timings";
export const LAST_SCAN_RESULTS_STORAGE_KEY = "iu_last-scan-results";
export const LAST_SCAN_TIMESTAMP_STORAGE_KEY = "iu_last-scan-time";

//TIMINGS CONSTANTS
export const DEFAULT_TIME_BETWEEN_SEARCH_CYCLES = 1000;
export const DEFAULT_TIME_TO_WAIT_AFTER_FIVE_SEARCH_CYCLES = 10000;
export const DEFAULT_TIME_BETWEEN_UNFOLLOWS = 4000;
export const DEFAULT_TIME_TO_WAIT_AFTER_FIVE_UNFOLLOWS = 300000;
export const DEFAULT_USERS_PER_SEARCH_CYCLE = 50;

// FILTER CONSTANTS
export const WITHOUT_PROFILE_PICTURE_URL_IDS = [
  "44884218_345707102882519_2446069589734326272_n",
  "464760996_1254146839119862_3605321457742435801_n",
];
