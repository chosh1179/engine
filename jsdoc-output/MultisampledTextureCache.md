# MultisampledTextureCache

Reference counted cache storing multi-sampled versions of depth buffers, which are reference counted and shared between render targets using the same user-specified depth-buffer. This is needed for the cases where the user provided depth buffer is used for depth-pre-pass and then the main render pass - those need to share the same multi-sampled depth buffer.

