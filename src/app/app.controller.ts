import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';

@Controller('users') // 예 : http : //loallhost:3000/users
export class AppController {
  /**
   * [C] Create - POST /users
   * 새로운 사용자 등록
   * 요청 본문에 이메일과 이름을 포함하여 새로운 사용자를 생성하는 엔드포인트입니다.
   */
  @Post()
  create(@Body() body: { email: string; name: string }) {
    return `${body.email} ${body.name}님이 생성되었습니다.`;
  }

  /**
   * [R] Read - GET /users
   * 전체 사용자 목록 조회
   * 예) GET /users?page=2
   */
  @Get()
  findAll(@Query('page') page?: number, @Query('limit') limit?: number) {
    const currentPage = page || 1; // 페이지 번호가 제공되지 않으면 기본값은 1
    return `페이지 ${currentPage}의 사용자 목록을 반환합니다. 페이지당 ${limit || 10}명씩 표시됩니다.`;
  }

  /**
   * [R] Read - GET /users/:id
   * 특정 사용자 조회
   * 예) GET /users/123
   */
  @Get(':id')
  findOne(@Param('id') id: string) {
    return `ID가 ${id}인 사용자를 반환합니다.`;
  }

  /**
   * [U] Update - PUT /users/:id
   * 사용자 정보 수정
   * PUT /users/5 {'name': '이몽룡'}
   */

  @Put(':id')
  update(@Param('id') id: string, @Body() body: { name: string }) {
    return `ID가 ${id}인 사용자의 이름을 ${body.name}으로 수정합니다.`;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return `ID가 ${id}인 사용자를 삭제합니다.`;
  }
}
