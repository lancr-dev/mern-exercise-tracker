import { ZapIcon } from 'lucide-react';

const RateLimitedUI = () => {
  return (
    <div>
      <div className='ratelimit-ui-container'>
        <div className='zap-icon'>
          <ZapIcon />
        </div>
        <div className='rate-limit-text'>
          <h1>Rate Limit Reached</h1>
          <h3>
            You've made too many requests in a short period. Please wait a
            moment.
          </h3>
          <p>Try again in a few seconds for the best experience.</p>
        </div>
      </div>
    </div>
  );
};

export default RateLimitedUI;
