# 0001. Use a deterministic trace for playback

The lab displays precomputed snapshots so stepping backward and changing the playback speed always produce repeatable state. A separate browser run checks the observed log order for the same fixed scenario. This keeps instruction-level playback independent of real timers and avoids evaluating arbitrary user code.
