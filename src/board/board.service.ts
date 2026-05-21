import { Injectable } from '@nestjs/common';

@Injectable()
export class BoardService {
  findAll() {
    return '게시판의 모든 글을 반환합니다.';
  }

  findOne(id: string) {
    return `ID가 ${id}인 게시글을 반환합니다.`;
  }
}
