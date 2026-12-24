#version 450

layout(location = 0) in vec2 fragTexCoord;
layout(location = 1) in vec3 primaryColour;
layout(location = 2) in vec3 secondaryColour;
layout(location = 3) in vec3 backgroundColour;

layout(location = 0) out vec4 outColour;

void main(){
	if (fragTexCoord.y < 0.3333){
		outColour = vec4(primaryColour, 1.0);
	} else if (fragTexCoord.y < 0.6667){
		outColour = vec4(secondaryColour, 1.0);
	} else {
		outColour = vec4(backgroundColour, 1.0);
	}
}