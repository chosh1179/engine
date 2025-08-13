/**
 * JSDoc 파서 스크립트 (전체 소스 코드 대상)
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
 * 디렉토리 내의 모든 JavaScript 파일을 재귀적으로 찾는 함수
 * @param {string} dir - 검색할 디렉토리 경로
 * @param {Array} fileList - 파일 목록을 저장할 배열
 * @returns {Array} JavaScript 파일 경로 목록
 */
function findJsFiles(dir, fileList = []) {
    const files = fs.readdirSync(dir);
    
    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory()) {
            findJsFiles(filePath, fileList);
        } else if (file.endsWith('.js') && !file.includes('test') && !file.includes('example')) {
            fileList.push(filePath);
        }
    }
    
    return fileList;
}

/**
 * JSDoc 주석을 파싱하는 함수
 * @param {string} filePath - 파싱할 파일 경로
 * @returns {Object} 파싱된 JSDoc 정보
 */
function parseJSDoc(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        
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
        } else {
            // 클래스가 없는 파일은 건너뜀
            return null;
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
            } else {
                result.methods.push({
                    name: methodName,
                    description: extractDescription(methodComment),
                    params: extractParams(methodComment),
                    returns: extractReturns(methodComment),
                    examples: extractExamples(methodComment),
                    overloads: extractOverloads(methodComment)
                });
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
        }
        
        return result;
    } catch (error) {
        console.error(`파일 읽기 오류 (${filePath}): ${error.message}`);
        return null;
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

/**
 * 카테고리별로 클래스를 그룹화하는 함수
 * @param {Array} parsedClasses - 파싱된 클래스 정보 배열
 * @returns {Object} 카테고리별로 그룹화된 클래스 정보
 */
function groupByCategory(parsedClasses) {
    const categories = {};
    
    for (const classInfo of parsedClasses) {
        if (!classInfo) continue;
        
        const category = classInfo.classCategory || 'Uncategorized';
        
        if (!categories[category]) {
            categories[category] = [];
        }
        
        categories[category].push(classInfo);
    }
    
    return categories;
}

/**
 * 카테고리별 인덱스 페이지 생성 함수
 * @param {Object} categories - 카테고리별로 그룹화된 클래스 정보
 * @returns {string} 인덱스 페이지 내용
 */
function generateIndexPage(categories) {
    let output = '# PlayCanvas Engine API 문서\n\n';
    output += '이 문서는 PlayCanvas 엔진의 API를 카테고리별로 정리한 것입니다.\n\n';
    
    output += '## 카테고리 목록\n\n';
    
    // 카테고리 목록
    for (const category in categories) {
        output += `- [${category}](#${category.toLowerCase()})\n`;
    }
    
    output += '\n';
    
    // 카테고리별 클래스 목록
    for (const category in categories) {
        output += `## ${category}\n\n`;
        
        for (const classInfo of categories[category]) {
            output += `- [${classInfo.className}](${classInfo.className}.md): ${classInfo.classDescription}\n`;
        }
        
        output += '\n';
    }
    
    return output;
}

// 메인 실행 함수
async function main() {
    // 출력 디렉토리 생성
    const outputDir = path.join(process.cwd(), 'jsdoc-output');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir);
    }
    
    // 소스 디렉토리 경로
    const srcDir = path.join(process.cwd(), 'src');
    
    // JavaScript 파일 목록 가져오기
    const jsFiles = findJsFiles(srcDir);
    console.log(`총 ${jsFiles.length}개의 JavaScript 파일을 찾았습니다.`);
    
    // 각 파일 파싱
    const parsedClasses = [];
    
    for (const filePath of jsFiles) {
        console.log(`파싱 중: ${filePath}`);
        const parsedData = parseJSDoc(filePath);
        
        if (parsedData && parsedData.className) {
            parsedClasses.push(parsedData);
            
            // 마크다운 파일 생성
            const formattedOutput = formatParsedData(parsedData);
            const outputPath = path.join(outputDir, `${parsedData.className}.md`);
            fs.writeFileSync(outputPath, formattedOutput, 'utf8');
            
            console.log(`${parsedData.className} 클래스 문서화 완료`);
        }
    }
    
    // 카테고리별로 그룹화
    const categories = groupByCategory(parsedClasses);
    
    // 인덱스 페이지 생성
    const indexContent = generateIndexPage(categories);
    fs.writeFileSync(path.join(outputDir, 'index.md'), indexContent, 'utf8');
    
    console.log(`총 ${parsedClasses.length}개의 클래스를 문서화했습니다.`);
    console.log(`결과가 ${outputDir} 디렉토리에 저장되었습니다.`);
}

main();

