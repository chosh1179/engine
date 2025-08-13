/**
 * JSDoc 파서 스크립트
 * 
 * PlayCanvas 엔진의 소스 코드에서 JSDoc 주석을 파싱하여 정규화된 형식으로 출력합니다.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// __dirname 대체
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * JSDoc 주석을 파싱하는 함수
 * @param {string} filePath - 파싱할 파일 경로
 * @returns {Object} 파싱된 JSDoc 정보
 */
function parseJSDoc(filePath) {
    console.log(`파싱할 파일 경로: ${filePath}`);
    
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        console.log(`파일 내용 일부: ${content.substring(0, 200)}...`);
        
        const result = {
            className: '',
            classDescription: '',
            classCategory: '',
            properties: [],
            methods: [],
            staticProperties: []
        };
        
        // 클래스 정보 추출
        const classMatch = content.match(/\/\*\*\s*\n([\s\S]*?)\*\/\s*\nclass\s+(\w+)/);
        if (classMatch) {
            result.className = classMatch[2];
            const classComment = classMatch[1];
            result.classDescription = extractDescription(classComment);
            result.classCategory = extractCategory(classComment);
            
            console.log(`클래스 이름: ${result.className}`);
            console.log(`클래스 설명: ${result.classDescription}`);
            console.log(`클래스 카테고리: ${result.classCategory}`);
        }
        
        // 속성 추출
        const propertyRegex = /\/\*\*\s*\n([\s\S]*?)\*\/\s*\n\s*(\w+);/g;
        let propMatch;
        while ((propMatch = propertyRegex.exec(content)) !== null) {
            const propComment = propMatch[1];
            const propName = propMatch[2];
            
            result.properties.push({
                name: propName,
                description: extractDescription(propComment),
                type: extractType(propComment)
            });
            
            console.log(`속성 발견: ${propName}`);
        }
        
        // 메서드 추출
        const methodRegex = /\/\*\*\s*\n([\s\S]*?)\*\/\s*\n\s*(\w+)\s*\(/g;
        let methodMatch;
        while ((methodMatch = methodRegex.exec(content)) !== null) {
            const methodComment = methodMatch[1];
            const methodName = methodMatch[2];
            
            if (methodName === 'constructor') {
                result.methods.push({
                    name: 'constructor',
                    description: extractDescription(methodComment),
                    params: extractParams(methodComment),
                    returns: extractReturns(methodComment),
                    examples: extractExamples(methodComment),
                    overloads: extractOverloads(methodComment)
                });
                
                console.log(`생성자 메서드 발견`);
            } else {
                result.methods.push({
                    name: methodName,
                    description: extractDescription(methodComment),
                    params: extractParams(methodComment),
                    returns: extractReturns(methodComment),
                    examples: extractExamples(methodComment),
                    overloads: extractOverloads(methodComment)
                });
                
                console.log(`메서드 발견: ${methodName}`);
            }
        }
        
        // 정적 속성 추출
        const staticPropRegex = /\/\*\*\s*\n([\s\S]*?)\*\/\s*\n\s*static\s+(\w+)\s*=/g;
        let staticPropMatch;
        while ((staticPropMatch = staticPropRegex.exec(content)) !== null) {
            const staticPropComment = staticPropMatch[1];
            const staticPropName = staticPropMatch[2];
            
            result.staticProperties.push({
                name: staticPropName,
                description: extractDescription(staticPropComment),
                type: extractType(staticPropComment),
                isReadonly: staticPropComment.includes('@readonly')
            });
            
            console.log(`정적 속성 발견: ${staticPropName}`);
        }
        
        return result;
    } catch (error) {
        console.error(`파일 읽기 오류: ${error.message}`);
        throw error;
    }
}

/**
 * 주석에서 설명 부분을 추출
 * @param {string} comment - JSDoc 주석
 * @returns {string} 추출된 설명
 */
function extractDescription(comment) {
    const lines = comment.split('\n');
    let description = '';
    
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.startsWith('* @')) break;
        if (line.startsWith('*')) {
            const content = line.substring(1).trim();
            if (content && !content.startsWith('@')) {
                description += content + ' ';
            }
        }
    }
    
    return description.trim();
}

/**
 * 주석에서 카테고리를 추출
 * @param {string} comment - JSDoc 주석
 * @returns {string} 추출된 카테고리
 */
function extractCategory(comment) {
    const categoryMatch = comment.match(/\*\s*@category\s+(\w+)/);
    return categoryMatch ? categoryMatch[1] : '';
}

/**
 * 주석에서 타입 정보를 추출
 * @param {string} comment - JSDoc 주석
 * @returns {string} 추출된 타입
 */
function extractType(comment) {
    const typeMatch = comment.match(/\*\s*@type\s+\{([^}]+)\}/);
    return typeMatch ? typeMatch[1] : '';
}

/**
 * 주석에서 파라미터 정보를 추출
 * @param {string} comment - JSDoc 주석
 * @returns {Array} 추출된 파라미터 정보
 */
function extractParams(comment) {
    const params = [];
    const paramRegex = /\*\s*@param\s+\{([^}]+)\}\s+(\[?[\w.]+\]?)\s*-\s*([^\n]+)/g;
    let match;
    
    while ((match = paramRegex.exec(comment)) !== null) {
        const type = match[1];
        const name = match[2].replace(/[\[\]]/g, '');
        const description = match[3].trim();
        const isOptional = match[2].includes('[');
        
        params.push({
            name,
            type,
            description,
            isOptional
        });
    }
    
    return params;
}

/**
 * 주석에서 반환 값 정보를 추출
 * @param {string} comment - JSDoc 주석
 * @returns {Object|null} 추출된 반환 값 정보
 */
function extractReturns(comment) {
    const returnsMatch = comment.match(/\*\s*@returns\s+\{([^}]+)\}\s+([^\n]+)/);
    
    if (returnsMatch) {
        return {
            type: returnsMatch[1],
            description: returnsMatch[2].trim()
        };
    }
    
    return null;
}

/**
 * 주석에서 예제 코드를 추출
 * @param {string} comment - JSDoc 주석
 * @returns {Array} 추출된 예제 코드
 */
function extractExamples(comment) {
    const examples = [];
    const exampleRegex = /\*\s*@example\s+([\s\S]*?)(?=\s*\*\s*@|\s*\*\/|$)/g;
    let match;
    
    while ((match = exampleRegex.exec(comment)) !== null) {
        const exampleText = match[1].trim();
        const formattedExample = exampleText
            .split('\n')
            .map(line => line.replace(/^\s*\*\s*/, ''))
            .join('\n')
            .trim();
        
        examples.push(formattedExample);
    }
    
    return examples;
}

/**
 * 주석에서 오버로드 정보를 추출
 * @param {string} comment - JSDoc 주석
 * @returns {Array} 추출된 오버로드 정보
 */
function extractOverloads(comment) {
    const overloads = [];
    const overloadRegex = /\*\s*@overload\s+([\s\S]*?)(?=\s*\*\s*@overload|\s*\*\s*@param|\s*\*\/|$)/g;
    let match;
    
    while ((match = overloadRegex.exec(comment)) !== null) {
        overloads.push(match[1].trim());
    }
    
    return overloads;
}

/**
 * 파싱된 JSDoc 정보를 정규화된 형식으로 출력
 * @param {Object} parsedData - 파싱된 JSDoc 정보
 * @returns {string} 정규화된 출력
 */
function formatParsedData(parsedData) {
    let output = '';
    
    // 클래스 정보
    output += `# ${parsedData.className}\n\n`;
    
    if (parsedData.classCategory) {
        output += `**카테고리:** ${parsedData.classCategory}\n\n`;
    }
    
    if (parsedData.classDescription) {
        output += `${parsedData.classDescription}\n\n`;
    }
    
    // 속성 정보
    if (parsedData.properties.length > 0) {
        output += `## 속성\n\n`;
        
        for (const prop of parsedData.properties) {
            output += `### ${prop.name}\n\n`;
            
            if (prop.type) {
                output += `**타입:** \`${prop.type}\`\n\n`;
            }
            
            if (prop.description) {
                output += `${prop.description}\n\n`;
            }
        }
    }
    
    // 메서드 정보
    if (parsedData.methods.length > 0) {
        output += `## 메서드\n\n`;
        
        for (const method of parsedData.methods) {
            if (method.name === 'constructor') {
                output += `### 생성자\n\n`;
            } else {
                output += `### ${method.name}()\n\n`;
            }
            
            if (method.description) {
                output += `${method.description}\n\n`;
            }
            
            // 오버로드 정보
            if (method.overloads && method.overloads.length > 0) {
                output += `#### 오버로드\n\n`;
                
                for (let i = 0; i < method.overloads.length; i++) {
                    output += `**오버로드 ${i + 1}:**\n\n\`\`\`\n${method.overloads[i]}\n\`\`\`\n\n`;
                }
            }
            
            // 파라미터 정보
            if (method.params && method.params.length > 0) {
                output += `#### 매개변수\n\n`;
                
                for (const param of method.params) {
                    const optionalMark = param.isOptional ? ' (선택사항)' : '';
                    output += `- \`${param.name}\`${optionalMark}: \`${param.type}\` - ${param.description}\n`;
                }
                
                output += '\n';
            }
            
            // 반환 값 정보
            if (method.returns) {
                output += `#### 반환\n\n`;
                output += `\`${method.returns.type}\`: ${method.returns.description}\n\n`;
            }
            
            // 예제 코드
            if (method.examples && method.examples.length > 0) {
                output += `#### 예제\n\n`;
                
                for (const example of method.examples) {
                    output += `\`\`\`javascript\n${example}\n\`\`\`\n\n`;
                }
            }
        }
    }
    
    // 정적 속성 정보
    if (parsedData.staticProperties.length > 0) {
        output += `## 정적 속성\n\n`;
        
        for (const prop of parsedData.staticProperties) {
            output += `### ${prop.name}\n\n`;
            
            if (prop.type) {
                output += `**타입:** \`${prop.type}\`\n\n`;
            }
            
            if (prop.isReadonly) {
                output += `**읽기 전용**\n\n`;
            }
            
            if (prop.description) {
                output += `${prop.description}\n\n`;
            }
        }
    }
    
    return output;
}

// 메인 실행 함수
async function main() {
    // 현재 작업 디렉토리 확인
    console.log(`현재 작업 디렉토리: ${process.cwd()}`);
    
    // 파일 목록 확인
    try {
        const files = fs.readdirSync(process.cwd());
        console.log('현재 디렉토리 파일 목록:', files);
    } catch (error) {
        console.error(`디렉토리 읽기 오류: ${error.message}`);
    }
    
    // src 디렉토리 확인
    try {
        const srcFiles = fs.readdirSync(path.join(process.cwd(), 'src'));
        console.log('src 디렉토리 파일 목록:', srcFiles);
    } catch (error) {
        console.error(`src 디렉토리 읽기 오류: ${error.message}`);
    }
    
    // 절대 경로 사용
    const filePath = path.join(process.cwd(), 'src/core/math/vec3.js');
    
    try {
        const parsedData = parseJSDoc(filePath);
        console.log('파싱된 데이터:', JSON.stringify(parsedData, null, 2));
        
        const formattedOutput = formatParsedData(parsedData);
        
        // 결과를 파일로 저장
        fs.writeFileSync('vec3-jsdoc.md', formattedOutput, 'utf8');
        console.log('JSDoc 파싱 및 정규화 완료. 결과가 vec3-jsdoc.md 파일에 저장되었습니다.');
    } catch (error) {
        console.error(`오류 발생: ${error.message}`);
        console.error(error.stack);
    }
}

main();

