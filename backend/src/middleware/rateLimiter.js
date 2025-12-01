import ratelimit from "../../config/upstash.js";

const rateLimiter = async (_, res, next) => {
  try {
    const { success } = await ratelimit.limit("my_ratelimit_key");

    if (!success) {
      return res.status(429).json({
        message: "TOo many requests, Please try again later...",
      });
    }
    next();
  } catch (error) {
    console.error("Rate Limit Error", error);
    next();
  }
};

export default rateLimiter;
