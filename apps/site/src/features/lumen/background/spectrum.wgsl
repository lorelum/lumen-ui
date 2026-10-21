struct Params {
  time: f32,
  aspect: f32,
  amplitude: f32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var colorField: texture_2d<f32>;
@group(0) @binding(2) var fieldSampler: sampler;

@fragment fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  // Match the static poster's cover crop, preserving the broad diagonal sweep.
  let sourceAspect = 1280.0 / 720.0;
  let cover = vec2f(min(params.aspect / sourceAspect, 1.0), min(sourceAspect / params.aspect, 1.0));
  let p = (uv - 0.5) * cover + 0.5;
  let t = params.time;

  // Separate low-frequency currents bend the folds locally instead of rotating the image.
  let edge = 0.916 - p.x - 0.441 * p.x * p.x;
  let water = smoothstep(-0.12, 0.16, p.y - edge);
  let sweep = p.x * 4.5 + p.y * 2.3;
  let swell = sin(t * 0.19 + sweep) - sin(sweep);
  let cross = sin(t * 0.13 - p.x * 5.2 + p.y * 3.1) - sin(-p.x * 5.2 + p.y * 3.1);
  let drift = sin(t * 0.11 + p.y * 6.0) - sin(p.y * 6.0);
  let current = vec2f(swell * 0.011 + cross * 0.006, cross * 0.013 + drift * 0.007);
  let edgeFade = smoothstep(0.0, 0.07, p.x) * smoothstep(0.0, 0.07, 1.0 - p.x)
    * smoothstep(0.0, 0.07, p.y) * smoothstep(0.0, 0.07, 1.0 - p.y);
  let sampleUv = clamp(p + current * mix(0.12, 1.0, water) * edgeFade * params.amplitude, vec2f(0.001), vec2f(0.999));

  var color = textureSampleLevel(colorField, fieldSampler, sampleUv, 0.0).rgb;
  // A very soft moving caustic rides the upper turquoise fold.
  let crest = exp(-pow((p.y - (0.53 - p.x * 0.39)) / 0.12, 2.0));
  let shimmer = sin(sweep * 1.4 - t * 0.22) - sin(sweep * 1.4);
  color += vec3f(0.010, 0.018, 0.015) * shimmer * crest * water * params.amplitude;
  return vec4f(clamp(color, vec3f(0.0), vec3f(1.0)), 1.0);
}
