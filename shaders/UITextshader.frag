#version 450

layout(location = 0) in vec2 fragTexCoord;
layout(location = 1) in vec3 primaryColour;
layout(location = 2) in vec3 secondaryColour;

layout(location = 0) out vec4 outColor;

layout(binding = 1) uniform sampler2D texSampler;

float median(float a, float b, float c){
	return max(min(a, b), min(max(a, b), c));
}

void main(){
	vec3 pix = texture(texSampler, fragTexCoord).rgb;
	
	// Here the antialiasing should be performed by multiplying d by <quad size> / <sdf character size> * 2.0, but neither of these values are available yet so this is the next best thing

	float d = median(pix.r, pix.g, pix.b) - 0.5;
	float width = fwidth(d);

	float w = smoothstep(-width * 0.5, width * 0.5, d); // The anti-aliased alpha value

	outColor = vec4(primaryColour, w);
}