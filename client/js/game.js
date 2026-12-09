export function formatCountdown(nextSwapAt){if(!nextSwapAt)return 'Round complete';return `Swap in ${Math.max(0,Math.ceil((nextSwapAt-Date.now())/1000))}s`}

