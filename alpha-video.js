
AFRAME.registerShader('alpha-packed', {
  schema: {
    src: { type: 'map', is: 'uniform' }
  },

  vertexShader: `
    varying vec2 vUv;

    void main() {
      vUv = uv;

      gl_Position = projectionMatrix *
                    modelViewMatrix *
                    vec4(position, 1.0);
    }
  `,

  fragmentShader: `
    uniform sampler2D src;
    varying vec2 vUv;

    void main() {
       vec2 uv = vUv;

      // 上半部：彩色畫面
      vec2 colorUV = vec2(uv.x, 0.5 + uv.y * 0.5);

      // 下半部：灰階透明遮罩
      vec2 alphaUV = vec2(uv.x, uv.y * 0.5);

      vec4 color = texture2D(src, colorUV);
      float alpha = texture2D(src, alphaUV).r;

      gl_FragColor = vec4(color.rgb, alpha);
    }
  `
});
