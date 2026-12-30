// GLSL kodunu clang ile doğrudan derlemek için küçük köprü (geliştirme aracı)
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <thread>
#include <vector>
#include <atomic>
#define I static inline __attribute__((always_inline))
typedef float vec2 __attribute__((ext_vector_type(2)));typedef float vec3 __attribute__((ext_vector_type(3)));typedef float vec4 __attribute__((ext_vector_type(4)));
struct mat2{float a,b,c,d;};
I vec2 mk2(float a){vec2 r;r.x=a;r.y=a;return r;}I vec2 mk2(float a,float b){vec2 r;r.x=a;r.y=b;return r;}I vec2 mk2(vec2 a){return a;}
I vec3 mk3(float a){vec3 r;r.x=a;r.y=a;r.z=a;return r;}I vec3 mk3(float a,float b,float c){vec3 r;r.x=a;r.y=b;r.z=c;return r;}I vec3 mk3(vec2 a,float c){return mk3(a.x,a.y,c);}I vec3 mk3(float c,vec2 a){return mk3(c,a.x,a.y);}I vec3 mk3(vec3 a){return a;}
I vec4 mk4(float a,float b,float c,float d){vec4 r;r.x=a;r.y=b;r.z=c;r.w=d;return r;}I vec4 mk4(vec3 a,float d){return mk4(a.x,a.y,a.z,d);}
I vec2 operator*(mat2 m,vec2 v){return mk2(m.a*v.x+m.c*v.y,m.b*v.x+m.d*v.y);}
#define F1(ad,if_) I float ad(float x){return if_;} I vec2 ad(vec2 v){return mk2(ad(v.x),ad(v.y));} I vec3 ad(vec3 v){return mk3(ad(v.x),ad(v.y),ad(v.z));}
namespace G{
I float floor(float x){return __builtin_floorf(x);}I vec2 floor(vec2 v){return __builtin_elementwise_floor(v);}I vec3 floor(vec3 v){return __builtin_elementwise_floor(v);}
I float abs(float x){return __builtin_fabsf(x);}I vec2 abs(vec2 v){return __builtin_elementwise_abs(v);}I vec3 abs(vec3 v){return __builtin_elementwise_abs(v);}
template<class T>I T fract(T x){return x-floor(x);}
F1(sin,__builtin_sinf(x)) F1(cos,__builtin_cosf(x)) F1(sqrt,__builtin_sqrtf(x)) F1(exp,__builtin_expf(x))
I float min(float a,float b){return a<b?a:b;}I float max(float a,float b){return a>b?a:b;}
I vec2 min(vec2 a,vec2 b){return __builtin_elementwise_min(a,b);}I vec2 max(vec2 a,vec2 b){return __builtin_elementwise_max(a,b);}I vec3 min(vec3 a,vec3 b){return __builtin_elementwise_min(a,b);}I vec3 max(vec3 a,vec3 b){return __builtin_elementwise_max(a,b);}
I vec2 min(vec2 a,float b){return min(a,mk2(b));}I vec2 max(vec2 a,float b){return max(a,mk2(b));}I vec3 min(vec3 a,float b){return min(a,mk3(b));}I vec3 max(vec3 a,float b){return max(a,mk3(b));}
I float clamp(float x,float a,float b){return min(max(x,a),b);}
I float mix(float a,float b,float t){return a+(b-a)*t;}I vec2 mix(vec2 a,vec2 b,float t){return a+(b-a)*t;}I vec3 mix(vec3 a,vec3 b,float t){return a+(b-a)*t;}
I float smoothstep(float a,float b,float x){x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x);}
I float dot(vec2 a,vec2 b){return a.x*b.x+a.y*b.y;}I float dot(vec3 a,vec3 b){vec3 c=a*b;return c.x+c.y+c.z;}
I float length(vec2 a){return __builtin_sqrtf(dot(a,a));}I float length(vec3 a){return __builtin_sqrtf(dot(a,a));}
I vec3 normalize(vec3 a){return a/length(a);}I vec3 cross(vec3 a,vec3 b){return a.yzx*b.zxy-a.zxy*b.yzx;}I vec3 reflect(vec3 i,vec3 n){return i-n*(2*dot(i,n));}
I float mod(float a,float b){return a-b*floor(a/b);}I float sign(float x){return x>0?1.f:x<0?-1.f:0.f;}
I float pow(float a,float b){return __builtin_powf(a,b);}I vec3 pow(vec3 a,vec3 b){return mk3(pow(a.x,b.x),pow(a.y,b.y),pow(a.z,b.z));}I vec3 clamp(vec3 x,float a,float b){return min(max(x,a),b);}I float atan(float y,float x){return __builtin_atan2f(y,x);}I float atan(float x){return __builtin_atanf(x);}I float acos(float x){return __builtin_acosf(x);}
}
#define vec2(...) mk2(__VA_ARGS__)
#define vec3(...) mk3(__VA_ARGS__)
#define vec4(...) mk4(__VA_ARGS__)
#define mat2(...) mat2{__VA_ARGS__}
